import { z } from "zod";

const USERS_KEY = "notes-demo-users-v1";
const SESSION_KEY = "notes-demo-session-v1";
const PBKDF2_ITERATIONS = 210_000;

const storedUserSchema = z.object({
  id: z.string().uuid(),
  fullName: z.string().min(1),
  email: z.string().email(),
  salt: z.string().regex(/^[0-9a-f]{32}$/),
  passwordHash: z.string().regex(/^[0-9a-f]{64}$/),
});

const storedUsersSchema = z.array(storedUserSchema);
const storedSessionSchema = z.object({ userId: z.string().uuid() });

type StoredDemoUser = z.infer<typeof storedUserSchema>;
type StoredDemoSession = z.infer<typeof storedSessionSchema>;

export type DemoUser = Pick<StoredDemoUser, "id" | "fullName" | "email">;

function readStorage(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    throw new Error(
      "Browser storage is unavailable. Enable local storage for this site and try again.",
    );
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    throw new Error(
      "Unable to save demo account data in this browser. Check the browser's storage settings.",
    );
  }
}

function parseStoredJson(raw: string, description: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error(
      `Saved ${description} could not be read. Clear this site's demo data and try again.`,
    );
  }
}

function readUsers(): StoredDemoUser[] {
  const raw = readStorage(USERS_KEY);

  if (raw === null) {
    return [];
  }

  const result = storedUsersSchema.safeParse(
    parseStoredJson(raw, "demo accounts"),
  );

  if (!result.success) {
    throw new Error(
      "Saved demo account data is invalid. Clear this site's demo data and sign up again.",
    );
  }

  return result.data;
}

function readSession(): StoredDemoSession | null {
  const raw = readStorage(SESSION_KEY);

  if (raw === null) {
    return null;
  }

  const result = storedSessionSchema.safeParse(
    parseStoredJson(raw, "demo session"),
  );

  if (!result.success) {
    throw new Error(
      "Saved demo session is invalid. Clear this site's demo data and sign in again.",
    );
  }

  return result.data;
}

function toDemoUser(user: StoredDemoUser): DemoUser {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
  };
}

function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

function hexToBytes(hex: string) {
  const bytes = new Uint8Array(hex.length / 2);

  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
  }

  return bytes;
}

async function hashPassword(password: string, salt: Uint8Array<ArrayBuffer>) {
  const key = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const derivedBits = await window.crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    key,
    256,
  );

  return bytesToHex(new Uint8Array(derivedBits));
}

function saveSession(userId: string) {
  writeStorage(SESSION_KEY, JSON.stringify({ userId }));
}

export function getSavedDemoUser(): DemoUser | null {
  const session = readSession();

  if (session === null) {
    return null;
  }

  const user = readUsers().find((candidate) => candidate.id === session.userId);

  if (!user) {
    throw new Error(
      "The saved demo session has no matching account. Clear this site's demo data and sign in again.",
    );
  }

  return toDemoUser(user);
}

export async function registerDemoUser(input: {
  fullName: string;
  email: string;
  password: string;
}): Promise<DemoUser> {
  const email = input.email.trim().toLowerCase();
  const users = readUsers();

  if (users.some((user) => user.email === email)) {
    throw new Error("An account with this email already exists. Please log in.");
  }

  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const storedUser: StoredDemoUser = {
    id: window.crypto.randomUUID(),
    fullName: input.fullName.trim(),
    email,
    salt: bytesToHex(salt),
    passwordHash: await hashPassword(input.password, salt),
  };

  writeStorage(USERS_KEY, JSON.stringify([...users, storedUser]));
  saveSession(storedUser.id);

  return toDemoUser(storedUser);
}

export async function authenticateDemoUser(
  emailInput: string,
  password: string,
): Promise<DemoUser> {
  const email = emailInput.trim().toLowerCase();
  const user = readUsers().find((candidate) => candidate.email === email);

  if (!user) {
    throw new Error("Email or password is incorrect.");
  }

  const passwordHash = await hashPassword(password, hexToBytes(user.salt));

  if (passwordHash !== user.passwordHash) {
    throw new Error("Email or password is incorrect.");
  }

  saveSession(user.id);
  return toDemoUser(user);
}

export function clearDemoSession() {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    throw new Error(
      "Unable to clear the demo session. Check the browser's storage settings and try again.",
    );
  }
}

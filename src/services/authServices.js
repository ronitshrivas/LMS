import { loadStore, saveStore, makeId } from "../utils/demoStore";

function createApiError(message, status = 400) {
  const error = new Error(message);
  error.response = { status, data: { message } };
  return error;
}

export const postSignup = async (data) => {
  const store = loadStore();
  const name = data.name?.trim();
  const email = data.email?.trim().toLowerCase();
  const password = data.password;

  const exists = store.users.some((u) => u.email.toLowerCase() === email);
  if (exists) {
    throw createApiError("Email is already registered. Please sign in instead.", 409);
  }

  const newUser = {
    _id: makeId("mgr"),
    name,
    email,
    password,
    role: "manager",
    photo_url: null
  };

  store.users.push(newUser);
  saveStore(store);

  return {
    message: "Sign Up Success",
    data: {
      name: newUser.name,
      email: newUser.email,
      token: `demo-token-${newUser._id}`,
      role: newUser.role,
      photo_url: null
    }
  };
};

export const postSignIn = async (data) => {
  const store = loadStore();
  const email = data.email?.trim().toLowerCase();
  const password = data.password;

  const user = store.users.find((u) => u.email.toLowerCase() === email);
  if (!user || user.password !== password) {
    throw createApiError("Email or password is incorrect", 400);
  }

  return {
    message: "User logged in successfully",
    data: {
      name: user.name,
      email: user.email,
      token: `demo-token-${user._id}`,
      role: user.role,
      photo_url: user.photo_url ?? null
    }
  };
};

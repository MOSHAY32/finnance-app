import { User } from "../models/User.js";

export const createUser = async (clerkId, name, email) => {
  const existing = await User.findOne({ clerkId });
  if (existing) return existing;

  const user = await User.create({ clerkId, name, email });
  return user;
};

export const getUserByClerkId = async (clerkId) => {
  return await User.findOne({ clerkId });
};
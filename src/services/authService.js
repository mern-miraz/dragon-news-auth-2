export const registerUser = async (createUser, email, password) => {
  return await createUser(email, password);
};

export const updateUserProfile = async (updateUser, data) => {
  return await updateUser({
    displayName: data.name,
    photoURL: data.photo,
  });
};

export const loginUser = async (signInUser, email, password) => {
  return await signInUser(email, password);
};

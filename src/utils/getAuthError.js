export const getAuthError = (error) => {
  switch (error.code) {
    case "auth/user-not-found":
      return "User not found";
    case "auth/wrong-password":
      return "Wrong password";
    case "auth/email-already-in-use":
      return "Email already exists";
    default:
      return "Something went wrong";
  }
};

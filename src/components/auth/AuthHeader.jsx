const AuthHeader = ({ title, subtitle }) => {
  return (
    <div className="space-y-2 text-center">
      <h2 className="text-4xl font-bold text-primary">{title}</h2>
      <p className="text-base-200">{subtitle}</p>
    </div>
  );
};

export default AuthHeader;

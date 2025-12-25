import Logo from "/flowva-logo.png";

const AppLoadingIndicator = () => {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-background text-foreground">
      <div className="animate-pulse">
        <img
          src={Logo}
          className="block size-36 lg:size-48 relative object-contain"
          alt="Scratchcode Logo"
        />
      </div>
    </div>
  );
};

export default AppLoadingIndicator;

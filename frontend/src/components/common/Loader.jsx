const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="w-full py-12 flex flex-col items-center justify-center">
      <div className="w-10 h-10 border-4 border-blushLight border-t-blush rounded-full animate-spin"></div>
      <p className="text-gray-500 text-sm mt-4">{text}</p>
    </div>
  );
};

export default Loader;
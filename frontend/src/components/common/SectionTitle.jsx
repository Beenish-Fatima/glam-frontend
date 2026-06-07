const SectionTitle = ({ title, subtitle, align = "center" }) => {
  const isCenter = align === "center";

  return (
    <div className={`${isCenter ? "text-center" : "text-left"} mb-8`}>
      <h2 className="font-playfair text-3xl md:text-4xl text-textDark">
        {title}
      </h2>

      <div
        className={`w-14 h-[2px] bg-blush mt-3 ${
          isCenter ? "mx-auto" : ""
        }`}
      ></div>

      {subtitle && (
        <p className="text-gray-500 text-sm mt-3 max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
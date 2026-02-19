const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch((err) =>
    console.log("error in asyncHandler: ", err),
  );
};

export { asyncHandler };

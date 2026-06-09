const Log = async (stack, level, packageName, message) => {
  try {
    console.log(`[${level}] [${stack}] [${packageName}] ${message}`);

    return {
      success: true,
    };
  } catch (error) {
    console.error("Logger failed:", error);

    return {
      success: false,
      error: error.message,
    };
  }
};

module.exports = Log;

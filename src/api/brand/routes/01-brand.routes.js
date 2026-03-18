module.exports = {
    routes: [
      {
        method: "GET",
        path: "/brands",
        handler: "brand.find",
        config: {
          policies: ["global::userContext"],
        },
      },
      {
        method: "POST",
        path: "/brands",
        handler: "brand.create",
        config: {
          policies: ["global::userContext"],
        },
      },
    ],
};

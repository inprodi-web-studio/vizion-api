module.exports = {
    routes: [
      {
        method: "GET",
        path: "/unities",
        handler: "unity.find",
        config: {
          policies: ["global::userContext"],
        },
      },
      {
        method: "POST",
        path: "/unities",
        handler: "unity.create",
        config: {
          policies: ["global::userContext"],
        },
      },
    ],
};

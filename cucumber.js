module.exports = {
    adactin: {
        require: ["tests/steps/*.steps.js",
            "tests/support/execution.js",
            "tests/support/hooks.js"
        ],
        paths: ["tests/features/*.feature"],
        publishQuiet: true,
        format: ["progress", "html:reports/cucumber-report.html"]
    },

    TestAutomation: {
    require: [
      "tests/Teststeps/*.js",
      "tests/Testsupport/execution.js",
      "tests/Testsupport/hooks.js"
    ],
    paths: [
      "tests/Testfeatures/*.feature"
    ],
    publishQuiet: true,
    format: [
      "progress",
      "html:reports/cucumber-report.html"
    ]
  },

  Sauce: {
    require: [
      "tests/steps1/*.js",
      "tests/support1/execution1.js",
      "tests/support1/hooks1.js"
    ],
    paths: [
      "tests/features1/*.feature"
    ],
    publishQuiet: true,
    format: [
      "progress",
      "html:reports/cucumber-report.html"
    ]
  }
}
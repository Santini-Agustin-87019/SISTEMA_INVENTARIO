export default {
  testEnvironment: "node",
  transform: {},
  testTimeout: 10000,
  setupFilesAfterEnv: ["./jest.setup.js"],
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
};

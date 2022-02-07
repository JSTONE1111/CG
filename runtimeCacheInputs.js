function getNxEnvironmentVariables() {
  return Object.keys(process.env)
    .filter((env) => /^NX_/i.test(env))
    .reduce((env, key) => {
      env[key] = process.env[key];
      return env;
    }, {});
}

function getReactEnvironmentVariables() {
  return Object.keys(process.env)
    .filter((env) => /^REACT_APP_/i.test(env))
    .reduce((env, key) => {
      env[key] = process.env[key];
      return env;
    }, {});
}

console.log(getNxEnvironmentVariables());
console.log(getReactEnvironmentVariables());

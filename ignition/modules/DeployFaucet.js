import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("DeployFaucetModule", (m) => {
  const MAX_SUPPLY = 1_000_000n * 10n ** 18n;

  const token = m.contract("Token", [
    "FaucetToken",
    "FTK",
    MAX_SUPPLY,
  ]);

  const faucet = m.contract("TokenFaucet", [
    token,
  ]);

  m.call(token, "setFaucet", [faucet]);

  return { token, faucet };
});

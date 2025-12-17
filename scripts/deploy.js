import { viem } from "hardhat";

async function main() {
  const MAX_SUPPLY = 1_000_000n * 10n ** 18n;

  const token = await viem.deployContract("Token", [
    "FaucetToken",
    "FTK",
    MAX_SUPPLY,
  ]);

  console.log("Token deployed to:", token.address);

  const faucet = await viem.deployContract("TokenFaucet", [
    token.address,
  ]);

  console.log("Faucet deployed to:", faucet.address);

  await token.write.setFaucet([faucet.address]);

  console.log("Faucet set as minter");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

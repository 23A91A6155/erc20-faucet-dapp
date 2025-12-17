import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import hre from "hardhat";

describe("Token Faucet", () => {
  let token;
  let faucet;
  let owner;
  let user;

  const MAX_SUPPLY = 1_000_000n * 10n ** 18n;

  beforeEach(async () => {
    const clients = await hre.network.provider.request({
      method: "eth_accounts",
      params: [],
    });

    owner = clients[0];
    user = clients[1];

    token = await hre.viem.deployContract("Token", [
      "TestToken",
      "TTK",
      MAX_SUPPLY,
    ]);

    faucet = await hre.viem.deployContract("TokenFaucet", [
      token.address,
    ]);

    await token.write.setFaucet([faucet.address], {
      account: owner,
    });
  });

  it("allows a user to claim tokens", async () => {
    await faucet.write.requestTokens({ account: user });

    const balance = await token.read.balanceOf([user]);
    assert(balance > 0n);
  });

  it("prevents claiming again before cooldown", async () => {
    await faucet.write.requestTokens({ account: user });

    await assert.rejects(
      faucet.write.requestTokens({ account: user }),
      /Cooldown period active/
    );
  });

  it("respects lifetime limit", async () => {
    for (let i = 0; i < 10; i++) {
      await hre.network.provider.send("evm_increaseTime", [86400]);
      await faucet.write.requestTokens({ account: user });
    }

    await hre.network.provider.send("evm_increaseTime", [86400]);

    await assert.rejects(
      faucet.write.requestTokens({ account: user }),
      /Lifetime limit reached/
    );
  });

  it("can be paused and unpaused by owner", async () => {
    await faucet.write.pause({ account: owner });

    await assert.rejects(
      faucet.write.requestTokens({ account: user }),
      /paused/
    );

    await faucet.write.unpause({ account: owner });

    await faucet.write.requestTokens({ account: user });
  });
});

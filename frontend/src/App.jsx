import { useState } from "react";
import { ethers } from "ethers";

// ✅ Correct deployed addresses
const TOKEN_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const FAUCET_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

// ✅ Minimal correct ABIs
const TOKEN_ABI = [
  "function balanceOf(address owner) view returns (uint256)"
];

const FAUCET_ABI = [
  "function requestTokens()"
];

function App() {
  const [account, setAccount] = useState("");
  const [balance, setBalance] = useState("0");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function connectWallet() {
    try {
      if (!window.ethereum) {
        alert("MetaMask not installed");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const network = await provider.getNetwork();

      // ✅ MUST be Hardhat Local
      if (network.chainId !== 31337n) {
        alert("❌ Switch MetaMask to Hardhat Local (31337)");
        return;
      }

      const accounts = await provider.send("eth_requestAccounts", []);
      const user = accounts[0];
      setAccount(user);

      const token = new ethers.Contract(
        TOKEN_ADDRESS,
        TOKEN_ABI,
        provider
      );

      const bal = await token.balanceOf(user);
      setBalance(ethers.formatEther(bal));

    } catch (err) {
      console.error(err);
      setMessage(err.message);
    }
  }

  async function claimTokens() {
    try {
      setLoading(true);
      setMessage("");

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const faucet = new ethers.Contract(
        FAUCET_ADDRESS,
        FAUCET_ABI,
        signer
      );

      const tx = await faucet.requestTokens();
      await tx.wait();

      setMessage("✅ Tokens claimed!");
      connectWallet();

    } catch (err) {
      console.error(err);
      setMessage(err.reason || err.message || "❌ Transaction failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h2>ERC-20 Faucet DApp</h2>

      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p><b>Connected:</b> {account}</p>
          <p><b>Token Balance:</b> {balance}</p>

          <button onClick={claimTokens} disabled={loading}>
            {loading ? "Claiming..." : "Claim Tokens"}
          </button>

          <p>{message}</p>
        </>
      )}
    </div>
  );
}

export default App;

import 'dotenv/config';
import { ethers } from 'ethers';
import fs from 'fs/promises';
import path from 'path';

async function main() {
  const rpcUrl = process.env.RPC_URL || 'http://127.0.0.1:8545';
  const privateKey = process.env.PRIVATE_KEY;
  const name = process.env.TOKEN_NAME || 'Tether USD';
  const symbol = process.env.TOKEN_SYMBOL || 'USDT';
  const owner = process.env.OWNER_ADDRESS;
  const recipient = process.env.RECIPIENT || owner;
  const mintTokens = BigInt(process.env.MINT_TOKENS || '1000000');

  if (!privateKey) throw new Error('PRIVATE_KEY is required');
  if (!owner) throw new Error('OWNER_ADDRESS is required');

  const provider = new ethers.JsonRpcProvider(rpcUrl);
  const wallet = new ethers.Wallet(privateKey, provider);

  const artifactPath = path.resolve(process.cwd(), 'artifacts/contracts/MockUSDT.sol/MockUSDT.json');
  const artifact = JSON.parse(await fs.readFile(artifactPath, 'utf8'));

  const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, wallet);
  const contract = await factory.deploy(name, symbol, owner);
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log('MockUSDT deployed to:', address);

  const decimals = await contract.decimals();
  const amount = ethers.parseUnits(mintTokens.toString(), decimals);

  const tx = await contract.mint(recipient, amount);
  await tx.wait();
  console.log(`Minted ${mintTokens.toString()} ${symbol} (${amount.toString()} base units) to ${recipient}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
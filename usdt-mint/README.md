USDT-like Mintable Token (6 decimals)

1) Copy .env.example to .env and fill values:
   - RPC_URL, PRIVATE_KEY, OWNER_ADDRESS, RECIPIENT (optional), MINT_TOKENS=1000000
2) Install deps and compile:
   npm install
   npx hardhat compile
3) Deploy and mint:
   npx hardhat run scripts/deploy.js --network sepolia

Notes:
- Token uses 6 decimals like USDT.
- Owner can mint via mint(address,uint256).
- Change TOKEN_NAME/TOKEN_SYMBOL in .env if desired.
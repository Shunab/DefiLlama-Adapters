const ADDRESSES = require('../helper/coreAssets.json')
const { sumTokensExport } = require('../helper/unwrapLPs')

// Live vault, then the earlier deployment that still holds a dust balance.
const VAULTS = [
  '0xf1461f93a1c20dea830153cb66222e98c87e8402',
  '0x0cbffe7b40b64d5fd04f1288f4c9fe0fc50e2f83',
]

module.exports = {
  hyperliquid: {
    tvl: sumTokensExport({
      owners: VAULTS,
      tokens: [ADDRESSES.hyperliquid.USDC],
    }),
  },
  methodology: 'TVL is USDC held in the Totalis RFQ vaults on HyperEVM. That balance is maker capital, open user stakes and accrued protocol fees.',
}

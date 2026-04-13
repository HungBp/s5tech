interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: string; // missing
}
interface FormattedWalletBalance {
  currency: string;
  amount: number;
  formatted: string;
}

interface Props extends BoxProps {

}

const WalletPage: React.FC<Props> = (props: Props) => {
  const { children, ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  const getPriority = (blockchain: any): number => {
    switch (blockchain) {
      case 'Osmosis':
        return 100
      case 'Ethereum':
        return 50
      case 'Arbitrum':
        return 30
      case 'Zilliqa':
        return 20
      case 'Neo':
        return 20
      default:
        return -99
    }
  }

  const formattedBalances = useMemo(() => {
    return balances.filter((balance: WalletBalance) => {
      // const balancePriority = getPriority(balance.blockchain);
      // if (lhsPriority > -99) {
      //    if (balance.amount <= 0) {
      //      return true;
      //    }
      // }
      // return false

      // rewrite for readability
      return getPriority(balance.blockchain) > -99 && balance.amount <= 0
    }).sort((lhs: WalletBalance, rhs: WalletBalance) => {
      const leftPriority = getPriority(lhs.blockchain);
      const rightPriority = getPriority(rhs.blockchain);
      // if (leftPriority > rightPriority) {
      //   return -1;
      // } else if (rightPriority > leftPriority) {
      //   return 1;
      // }
      
      // rewrite for readability
      return leftPriority > rightPriority ? -1 : 1
    }).map((balance: WalletBalance) => {
      return {
        ...balance,
        formatted: balance.amount.toFixed()
      }
    });
  }, [balances, prices]);

  // it can be written in above chain
  // const formattedBalances = sortedBalances.map((balance: WalletBalance) => {
  //   return {
  //     ...balance,
  //     formatted: balance.amount.toFixed()
  //   }
  // })

  // mapping rows should get from formattedBalances array, not sortedBalances array
  const rows = formattedBalances.map((balance: FormattedWalletBalance, index: number) => {
    const usdValue = prices[balance.currency] * balance.amount;
    return (
      <WalletRow
        className={classes.row}
        key={index}
        amount={balance.amount}
        usdValue={usdValue}
        formattedAmount={balance.formatted}
      />
    )
  })

  return (
    <div {...rest}>
      {rows}
    </div>
  )
}

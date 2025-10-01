import { useContext } from "react"
import TransactionItem from "../../components/TransactionItem"
import { MoneyContext } from "../../contexts/GlobalState"
import { globalStyles } from "../../styles/globalStyles"


export default function Index() {

  const [transaction] = useContext(MoneyContext)
    return(
      <TransactionItem style = {globalStyles.screenContainer}/>
    )
  }
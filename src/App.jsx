import { useState } from 'react'
import HeadingComponents from './components/heading'
import ListCostum from './components/list'
import InputCostum from './components/input'
import ButtonCostum from './components/button'
function App() {
 const [list,setList]=useState(["membaca","menulis"])
 const [teks,setTeks] =useState("")
 const getTeks =(e)=>{
  setTeks(e.target.value)
 }
 const addNewTodolist=()=>{
  setList([...list,teks])
 }
  return (
    <>
    <HeadingComponents name="todolist"/>
    <ul>
      {list.map((data)=>(
         <ListCostum datas={data}/>
      ))}
    </ul>
    <h3>{teks}</h3>
    <InputCostum inputName="todolist form" valueInput={teks}  typeInput="text" placeholderInput="masukkan inputan" changeInput={getTeks}/>
    <ButtonCostum nameBtn="+" actionBtn={addNewTodolist}/>
    </>
  )
}

export default App

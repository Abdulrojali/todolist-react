function InputCostum({inputName,valueInput,typeInput,changeInput,placeholderInput}){
    return (
        <div className="formInp">
            <label htmlFor="">{inputName}</label>
   <input         
        type={typeInput} 
        value={valueInput} 
        placeholder={placeholderInput}  
        onChange={changeInput} />
        </div>
    )

}

export default InputCostum
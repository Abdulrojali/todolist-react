function HeadingComponents(props){
    if(props.name){
        return <h3>{props.name}</h3>
    }
    else{
        return <p>not found props!</p>
    }
}


export default HeadingComponents
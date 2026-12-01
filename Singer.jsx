export default function Singer({singer}){
    console.log(singer);
    return(
        
        <div>
            <li>Singer-Name:{singer.name} </li>
            <li>Singer-Age:{singer.age} </li>
        </div>
    )

}
import './book.css'
export default function Book({ book }){
    const{id,name} = book
    return (
        <div className='book'>
<p>Book-Name: {name}</p>
<p>Book-Id: {id}</p>
        </div>
    )
}
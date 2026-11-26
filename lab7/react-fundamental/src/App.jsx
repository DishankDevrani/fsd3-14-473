//function must return single element.
// <> </> : fragments can be used to group multiple elements.
//Component-Any js function that returns html directly.
//Component can be called as html tag.
//The tag must be closed.
//Component first character must be capital letter.
function Hello(args){
  return (
    <>
    <h1>{args.name}</h1>
    <img src={args.imageUrl} alt={args.name} style={{height: "100px", width: "75px"}}/>
    <h2>Rs.{args.price}</h2>
    <h3>Author: {args.author}</h3>
    <h4>Rating: {args.rating}</h4>
    </>
  );
}

export default function App(){
  const books = [
    
  {
    "name": "The Psychology of Money",
    "author": "Morgan Housel",
    "price": 199,
    "rating": 4.6,
    "image_url": "https://images-na.ssl-images-amazon.com/images/I/81Lb75rUhLL.jpg"
  },
  {
    "name": "The Seven Husbands of Evelyn Hugo",
    "author": "Taylor Jenkins Reid",
    "price": 299,
    "rating": 4.4,
    "image_url": "https://images-na.ssl-images-amazon.com/images/I/71ZvnK+4JiL.jpg"
  },
  {
    "name": "The Subtle Art of Not Giving a F*ck",
    "author": "Mark Manson",
    "price": 199,
    "rating": 4.5,
    "image_url": "https://images-na.ssl-images-amazon.com/images/I/71QKQ9mwV7L.jpg"
  },
  {
    "name": "Rich Dad Poor Dad",
    "author": "Robert T. Kiyosaki",
    "price": 199,
    "rating": 4.6,
    "image_url": "https://images-na.ssl-images-amazon.com/images/I/81bsw6fnUiL.jpg"
  },
  {
    "name": "Think Like a Monk",
    "author": "Jay Shetty",
    "price": 199,
    "rating": 4.6,
    "image_url": "https://images-na.ssl-images-amazon.com/images/I/81s6DUyQCZL.jpg"
  },
  {
    "name": "Deep Work",
    "author": "Cal Newport",
    "price": 199,
    "rating": 4.6,
    "image_url": "https://images-na.ssl-images-amazon.com/images/I/71g2ednj0JL.jpg"
  },
  {
    "name": "The Almanack of Naval Ravikant",
    "author": "Eric Jorgenson",
    "price": 199,
    "rating": 4.7,
    "image_url": "https://images-na.ssl-images-amazon.com/images/I/61wAZ7+6nGL.jpg"
  },
  {
    "name": "Man's Search for Meaning",
    "author": "Viktor E. Frankl",
    "price": 129,
    "rating": 4.7,
    "image_url": "https://images-na.ssl-images-amazon.com/images/I/71tdb15+8+L.jpg"
  },
  {
    "name": "The Alchemist",
    "author": "Paulo Coelho",
    "price": 249,
    "rating": 4.6,
    "image_url": "https://images-na.ssl-images-amazon.com/images/I/71aFt4+OTOL.jpg"
  },
  {
    "name": "Harry Potter and the Philosopher's Stone",
    "author": "J.K. Rowling",
    "price": 349,
    "rating": 4.8,
    "image_url": "https://images-na.ssl-images-amazon.com/images/I/81YOuOGFCJL.jpg"
  }

    
]
  return( 
  <>
  <h1>Hello React</h1>
  <Hello name="Let us C" price="355" author="Yashwant Kanitkar" />
  <Hello name="Let us C++" price="999" author="Me" />
  <Hello {...books[0]} />
  {
    books.map((item)=><Hello {...item}/>)
  }
  </> 
  );
}
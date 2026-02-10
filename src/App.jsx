
import './App.css'

function App() {

let ism = 'Dior'

let vaqt = new Date()

function Nol(son) {

  return son < 10 ? '0' + son : son

}

  let raqam = (Math.random() * 100).toFixed()

  let soat = vaqt.getHours()

  return (
    <>
    <header className={soat > 7 || soat < 19 ? 'white' : 'black'}>
      <div className='Div1'>
        <h3>Hello my name is: {ism} </h3>
      <h3>This is the day: 10.02.2026</h3>
      <h3>A random number from 0 to 100:</h3>
      <h1>{raqam}</h1>
      </div>
    </header>
    </>
  )
}

export default App

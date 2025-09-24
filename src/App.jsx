import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'
import SearchInput from './components/SearchInput'

export default function App() {
  const [usuarios, setUsuarios] = useState([])
  const [filtrados, setFiltrados] = useState([])
  const [cargando, setCargando] = useState(false)
  const [modalUsuario, setModalUsuario] = useState(null)

  const obtenerUsuarios = async () => {
    try {
      const response = await axios.get('http://localhost:4000/usuarios')
      setUsuarios(response.data)
      setFiltrados(response.data)
    } catch (error) {
      console.error('Error al obtener usuarios:', error)
    }
  }

  useEffect(() => {
    obtenerUsuarios()
  }, [])

  const filtrarUsuarios = useCallback((query) => {
    setCargando(true)
    const q = query.trim().toLowerCase()

    setTimeout(() => {
      const resultados = usuarios.filter(usuario =>
        [usuario.nombre, usuario.perfil, usuario.intereses, usuario.email].some(campo =>
          String(campo).toLowerCase().includes(q)
        )
      )
      setFiltrados(resultados)
      setCargando(false)
    }, 2000) // Carga visual por 2 segundos
  }, [usuarios])

  const abrirModal = (usuario) => setModalUsuario(usuario)
  const cerrarModal = () => setModalUsuario(null)

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 p-4'>
      <h1 className='text-4xl font-extrabold text-center mb-6 text-gray-800 tracking-wide'> BUSCADOR DE USUARIOS</h1>

      <div className="max-w-xl mx-auto">
        <SearchInput onSearch={filtrarUsuarios} />
      </div>

      {cargando ? (
        <div className="flex justify-center items-center mt-12">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      ) : (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8 px-2'>
          {filtrados.map(usuario => (
            <Card key={usuario.id} usuario={usuario} onClick={() => abrirModal(usuario)} />
          ))}
        </div>
      )}

      {modalUsuario && (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md relative animate-fadeIn">
            <button
              onClick={cerrarModal}
              className="absolute top-3 right-4 text-gray-500 hover:text-red-500 text-2xl font-bold"
            >
              &times;
            </button>
            <img src={modalUsuario.foto} alt={modalUsuario.nombre} className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-blue-300" />
            <h2 className="text-2xl font-bold text-center mt-4 text-gray-800">{modalUsuario.nombre}</h2>
            <p className="text-center text-sm text-gray-500">{modalUsuario.perfil}</p>
            <p className="text-center text-sm text-gray-500">{modalUsuario.intereses}</p>
            <p className="text-center text-blue-600 mt-2">{modalUsuario.email}</p>
          </div>
        </div>
      )}
    </div>
  )
}

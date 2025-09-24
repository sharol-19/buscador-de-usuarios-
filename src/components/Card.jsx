export default function Card({ usuario, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-[1.03]"
    >
      <img
        src={usuario.foto}
        alt={usuario.nombre}
        className="w-20 h-20 md:w-24 md:h-24 rounded-full mx-auto object-cover border-2 border-blue-200"
      />
      <h3 className="text-center text-lg font-semibold mt-3 text-gray-800">{usuario.nombre}</h3>
      <p className="text-center text-sm text-gray-500">{usuario.perfil}</p>
      <p className="text-center text-sm text-gray-500">{usuario.intereses}</p>
      <p className="text-center text-sm text-blue-600 mt-1">{usuario.email}</p>
    </div>
  )
}

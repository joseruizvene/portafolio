export default function About() {
  const features = [
    {
      icon: '🎯',
      title: 'Enfocado en Resultados',
      description: 'Desarrollo soluciones que generan impacto real en los usuarios',
    },
    {
      icon: '💡',
      title: 'Innovador',
      description: 'Siempre explorando nuevas tecnologías y mejores prácticas',
    },
    {
      icon: '🚀',
      title: 'Rápido y Eficiente',
      description: 'Código limpio, optimizado y de alto rendimiento',
    },
    {
      icon: '🤝',
      title: 'Colaborativo',
      description: 'Trabajo en equipo y comunicación efectiva',
    },
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Sobre Mí
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Soy un desarrollador apasionado por crear experiencias web excepcionales.
            Con experiencia en tecnologías modernas y un enfoque en la calidad del código.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-purple-100"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-purple-100">
          <h3 className="text-2xl font-bold mb-4 text-gray-800">Mi Historia</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Comencé mi viaje en el desarrollo web hace varios años, y desde entonces he trabajado
            en diversos proyectos que van desde aplicaciones web empresariales hasta sitios
            personales creativos.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Mi objetivo es crear soluciones digitales que no solo sean visualmente atractivas,
            sino también funcionales, accesibles y que brinden una excelente experiencia de usuario.
          </p>
        </div>
      </div>
    </section>
  );
}

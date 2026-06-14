export default function Work() {
  const proyectos = [
    {
      numero: "01",
      titulo: "ETL Pipeline — Bolsa de Valores",
      empresa: "Cliente BMV",
      periodo: "2026",
      descripcion: "Pipeline ETL con Terraform + AWS Lambda para procesamiento de datos financieros. Infraestructura como código con manejo de capas Lambda y flujo de deployment automatizado.",
      tags: ["Terraform", "AWS Lambda", "Python"],
    },
    {
      numero: "02",
      titulo: "Dashboard de Activos Vehiculares",
      empresa: "Cliente interno",
      periodo: "2026",
      descripcion: "Dashboard de gestión en Apache Superset sobre PostgreSQL con campos hasheados MD5. Estrategia de dataset maestro y resolución de casting específico de PostgreSQL.",
      tags: ["Apache Superset", "PostgreSQL", "SQL"],
    },
    {
      numero: "03",
      titulo: "API de Búsqueda con Paginación",
      empresa: "Proyecto interno",
      periodo: "2026",
      descripcion: "API de búsqueda general y FAQ sobre OpenSearch con paginación, desplegada en AWS API Gateway. Conventional commits y branch naming con user story references.",
      tags: ["OpenSearch", "AWS API Gateway", "Python"],
    },
    {
      numero: "04",
      titulo: "Sincronización SmartSheet → Odoo",
      empresa: "Cliente PointB",
      periodo: "2026",
      descripcion: "Workflow n8n para sincronizar datos de resource planning de SmartSheet al módulo Planning de Odoo. Resolución de cuatro issues de integridad de datos.",
      tags: ["n8n", "Odoo", "SmartSheet"],
    },
  ];

  return (
    <main style={{maxWidth: '672px', margin: '0 auto', padding: '80px 48px'}}>
      <p style={{fontSize: '11px', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '16px'}}>
        Trabajo
      </p>
      <p style={{fontSize: '14px', color: 'rgba(255,255,255,0.3)', lineHeight: '1.7', marginBottom: '64px'}}>
        Algunos proyectos están sujetos a acuerdos de confidencialidad. Lo que comparto aquí es una muestra representativa.
      </p>

      <div>
        {proyectos.map((p) => (
          <div key={p.numero} style={{borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '32px', marginBottom: '32px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px'}}>
              <div>
                <span style={{fontSize: '11px', color: 'rgba(255,255,255,0.2)', marginRight: '12px'}}>{p.numero}</span>
                <span style={{fontSize: '15px', fontWeight: '500', color: '#e8e8e8'}}>{p.titulo}</span>
                <p style={{fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginTop: '4px', paddingLeft: '28px'}}>{p.empresa}</p>
              </div>
              <span style={{fontSize: '12px', color: 'rgba(255,255,255,0.2)'}}>{p.periodo}</span>
            </div>
            <p style={{fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.75', marginBottom: '16px', paddingLeft: '28px'}}>
              {p.descripcion}
            </p>
            <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap', paddingLeft: '28px'}}>
              {p.tags.map((tag) => (
                <span key={tag} style={{fontSize: '11px', color: 'rgba(255,255,255,0.3)', border: '1px solid rgba(255,255,255,0.06)', padding: '3px 10px', borderRadius: '3px'}}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
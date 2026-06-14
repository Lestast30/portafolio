export default function About() {
  const skills: Record<string, string[]> = {
    "Data & Cloud": ["Databricks", "PySpark", "Snowflake", "AWS", "Azure", "Terraform", "AWS Lambda", "Amazon Bedrock"],
    "Visualización & BI": ["QuickSight", "Apache Superset", "Power BI"],
    "Integraciones": ["n8n", "Odoo", "SAM CLI", "OpenSearch", "11 Labs"],
    "Certificaciones": ["AWS Cloud Practitioner", "Databricks Data Engineer", "Databricks ML Associate"],
  };

  return (
    <main style={{maxWidth: '672px', margin: '0 auto', padding: '80px 48px'}}>
      <p style={{fontSize: '11px', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '40px'}}>
        Acerca de mí
      </p>
      <p style={{fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.85', marginBottom: '24px'}}>
        Ingeniero de Datos con cinco años de experiencia en PointB (antes Lumston), trabajando con clientes como Volaris, Nike, Warner, Disney y VivaAerobus.
      </p>
      <p style={{fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.85', marginBottom: '64px'}}>
        Certificado en AWS Cloud Practitioner y múltiples tracks de Databricks. Cómodo tanto en ingeniería de datos como en infraestructura con Terraform y SAM CLI.
      </p>
      <div style={{borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '48px'}}>
        <p style={{fontSize: '11px', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '40px'}}>
          Skills
        </p>
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} style={{marginBottom: '32px'}}>
            <p style={{fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginBottom: '12px'}}>
              {category}
            </p>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px'}}>
              {items.map((skill) => (
                <span key={skill} style={{fontSize: '13px', color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: '4px 12px', borderRadius: '4px'}}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
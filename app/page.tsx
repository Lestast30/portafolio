export default function Home() {
  return (
    <main style={{maxWidth: '672px', margin: '0 auto', padding: '80px 48px'}}>
      <div style={{width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', color: 'rgba(255,255,255,0.3)', marginBottom: '40px'}}>
        EC
      </div>
      <p style={{fontSize: '11px', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '24px'}}>
        Data Engineer · Guadalajara, MX
      </p>
      <h1 style={{fontSize: '42px', fontWeight: '500', color: '#e8e8e8', lineHeight: '1.15', marginBottom: '12px'}}>
        Efrén Carlos<br />Villalobos
      </h1>
      <p style={{fontSize: '16px', color: 'rgba(255,255,255,0.4)', marginBottom: '40px'}}>
        Ingeniero de Datos — PointB
      </p>
      <p style={{fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.8', borderLeft: '2px solid rgba(255,255,255,0.08)', paddingLeft: '20px', marginBottom: '48px'}}>
        Cinco años construyendo pipelines de datos, arquitecturas cloud y dashboards de negocio.
        Me especializo en convertir datos complejos en decisiones claras, usando Databricks,
        PySpark, AWS y Terraform como herramientas del día a día.
      </p>
      <a href="/Efren_Villalobos_CV.pdf" style={{display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: '6px', textDecoration: 'none'}}>
        Ver CV
      </a>
      <div style={{display: 'flex', gap: '24px', marginTop: '48px'}}>
        <a href="https://linkedin.com" target="_blank" style={{fontSize: '12px', color: 'rgba(255,255,255,0.3)', textDecoration: 'none'}}>LinkedIn</a>
        <a href="https://github.com/Lestast30" target="_blank" style={{fontSize: '12px', color: 'rgba(255,255,255,0.3)', textDecoration: 'none'}}>GitHub</a>
        <a href="mailto:tu@email.com" style={{fontSize: '12px', color: 'rgba(255,255,255,0.3)', textDecoration: 'none'}}>Email</a>
      </div>
    </main>
  );
}
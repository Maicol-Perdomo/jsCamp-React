import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import snarkdown from "snarkdown";

import styles from "./Detail.module.css";
import { Link } from "../components/Link";

function JobSection({title, content}) {
  const html = snarkdown(content);
  return (
    <section className={`${styles.section}`}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={`${styles.sectionContent} prose`} dangerouslySetInnerHTML={{
        __html: html
      }}>
      </div>
    </section>
  )
}

function DetailPageBreadcrumb({job}) {
  return(  
    <nav className={styles.breadcrumb}>
      <Link
        to="/search"
        className={styles.breadcrumbLink}
      >
        Empleos
      </Link>
      <span className={styles.breadcrumbSeparator}>/</span>
      <span className={styles.breadcrumbCurrent}>{job.titulo}</span>
    </nav>
  ) 
}

function DetailPageHeader({job}) {
  const { isLoggedIn } = useContext(AuthContext);
  return (
    <header className={`${styles.header}`}>
          <div className={styles.headerMeta}>
            <h1 className={styles.title}>{job.titulo}</h1>
            <p className={styles.meta}>{job.empresa} • {job.ubicacion}</p>
          </div>

          <button disabled={!isLoggedIn } className={styles.applyButton}>
            {isLoggedIn ? "Aplicar ahora" : "Inicia sesión para aplicar"}
          </button>
        </header>
  )
}
export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://jscamp-api.vercel.app/api/jobs/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Job not found");
        }
        return response.json();
      })
      .then((json) => {
        setJob(json);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      })
  }, [id]);

  if (loading) {
    return <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
      <div className={styles.loading}>
        <p className={styles.loadingText}>Cargando...</p>
      </div>
    </div>
  }

  if (error || !job) {
    return (
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
        <div className={styles.error}>
          <h2 className={styles.errorTitle}>
            Oferta no encontrada
          </h2>
          <button
            onClick={() => navigate('/')}
            className={styles.errorButton}
          >
            Volver al inicio
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <DetailPageBreadcrumb job={job} />
      <div className={styles.content}>
        <DetailPageHeader job={job} />

        <JobSection title="Descripción del trabajo" content={job.content.description} />
        <JobSection title="Responsabilidades" content={job.content.responsibilities} />
        <JobSection title="Requisitos" content={job.content.requirements} />
        <JobSection title="Sobre Nosotros" content={job.content.about} />
      </div>
    </div>
  )
}

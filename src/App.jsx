import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import HomePage from '@/pages/HomePage';
import FilmlerPage from '@/pages/FilmlerPage';
import DizilerPage from '@/pages/DizilerPage';
import NeIzlesemPage from '@/pages/NeIzlesemPage';
import BlogPage from '@/pages/BlogPage';
import MovieDetailPage from '@/pages/MovieDetailPage';
import TvDetailPage from '@/pages/TvDetailPage';
import TurHubPage from '@/pages/TurHubPage';
import HakkimizdaPage from '@/pages/HakkimizdaPage';
import GizlilikPage from '@/pages/GizlilikPage';
import KullanimPage from '@/pages/KullanimPage';
import IletisimPage from '@/pages/IletisimPage';
import TmdbBilgiPage from '@/pages/TmdbBilgiPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/filmler" element={<FilmlerPage />} />
        <Route path="/diziler" element={<DizilerPage />} />
        <Route path="/ne-izlesem" element={<NeIzlesemPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/film/:id" element={<MovieDetailPage />} />
        <Route path="/dizi/:id" element={<TvDetailPage />} />
        <Route path="/tur/:slug" element={<TurHubPage />} />
        <Route path="/hakkimizda" element={<HakkimizdaPage />} />
        <Route path="/gizlilik-politikasi" element={<GizlilikPage />} />
        <Route path="/kullanim-sartlari" element={<KullanimPage />} />
        <Route path="/iletisim" element={<IletisimPage />} />
        <Route path="/tmdb-bilgilendirme" element={<TmdbBilgiPage />} />
      </Route>
    </Routes>
  );
}

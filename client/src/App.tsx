import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EntryPage from './pages/EntryPage';
import CreateEntryPage from './pages/CreateEntryPage';
import Layout from './components/Layout';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/entry/:id" element={<EntryPage />} />
        <Route path="/create" element={<CreateEntryPage />} />
      </Routes>
    </Layout>
  );
}

export default App;

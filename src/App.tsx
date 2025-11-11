import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Messages from './pages/Messages';
import CreateMessage from './pages/CreateMessage';
import ComingSoon from './pages/ComingSoon';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/messages" replace />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/create-message" element={<CreateMessage />} />
        <Route path="/stores" element={<ComingSoon title="Stores" />} />
        <Route path="/products" element={<ComingSoon title="Products" />} />
        <Route path="/suppliers" element={<ComingSoon title="Suppliers" />} />
        <Route path="/credits" element={<ComingSoon title="Credits" />} />
        <Route path="/returns" element={<ComingSoon title="Returns" />} />
        <Route path="/reports" element={<ComingSoon title="Reports" />} />
        <Route path="/service-status" element={<ComingSoon title="Service Status" />} />
        <Route path="/admin" element={<ComingSoon title="Admin" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

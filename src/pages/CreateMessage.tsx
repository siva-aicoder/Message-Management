import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import PageLayout from '../components/PageLayout';

interface Store {
  id: string;
  code: string;
  name: string;
  area: string;
  status: string;
  postcode: string;
  created_at: string;
}

const DEFAULT_USER_ID = '7ce7a90a-be72-4d10-be4a-51d314a9ed7d';

export default function CreateMessage() {
  const navigate = useNavigate();
  const [subject, setSubject] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [storeInput, setStoreInput] = useState('');
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [availableStores, setAvailableStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const response = await fetch('http://172.205.248.111:5678/webhook/get-all-stores');
      const data = await response.json();
      setAvailableStores(data.filter((store: Store) => store.status === 'active'));
    } catch (error) {
      console.error('Error fetching stores:', error);
    }
  };

  const handleStoreInputAdd = () => {
    if (!storeInput.trim()) return;

    const stores = storeInput.split(',').map(s => s.trim()).filter(s => s);
    const uniqueStores = Array.from(new Set([...selectedStores, ...stores]));
    setSelectedStores(uniqueStores);
    setStoreInput('');
  };

  const handleStoreSelection = (storeCode: string) => {
    if (selectedStores.includes(storeCode)) {
      setSelectedStores(selectedStores.filter(s => s !== storeCode));
    } else {
      setSelectedStores([...selectedStores, storeCode]);
    }
  };

  const handleSelectAllStores = () => {
    const allStoreCodes = availableStores.map(store => store.code);
    setSelectedStores(allStoreCodes);
    setShowStoreModal(false);
  };

  const handleRemoveStore = (store: string) => {
    setSelectedStores(selectedStores.filter(s => s !== store));
  };

  const handleSendMessage = async () => {
    if (!subject.trim() || !messageBody.trim()) {
      alert('Please fill in both subject and message');
      return;
    }

    if (selectedStores.length === 0) {
      alert('Please select at least one store');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://172.205.248.111:5678/webhook/create-new-message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: subject,
          body: messageBody,
          list_of_stores: selectedStores,
          user_id: DEFAULT_USER_ID,
        }),
      });

      if (response.ok) {
        alert('Message sent successfully!');
        navigate('/messages');
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">Create Message</h1>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent outline-none"
              placeholder="Enter message subject"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Message
            </label>
            <textarea
              value={messageBody}
              onChange={(e) => setMessageBody(e.target.value)}
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent outline-none resize-none"
              placeholder="Enter your message"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Store Selection
            </label>

            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="flex-1">
                  <input
                    type="text"
                    value={storeInput}
                    onChange={(e) => setStoreInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleStoreInputAdd()}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent outline-none"
                    placeholder="Enter store codes (comma-separated)"
                  />
                </div>
                <button
                  onClick={handleStoreInputAdd}
                  className="bg-[#1e3a5f] hover:bg-[#2d4a6f] text-white px-6 py-2 rounded-lg transition-colors font-medium"
                >
                  Add Stores
                </button>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowStoreModal(true)}
                  className="flex-1 bg-[#1e3a5f] hover:bg-[#2d4a6f] text-white px-6 py-3 rounded-lg transition-colors font-medium"
                >
                  Choose stores from list
                </button>
                <button
                  onClick={handleSelectAllStores}
                  className="flex-1 bg-[#1e3a5f] hover:bg-[#2d4a6f] text-white px-6 py-3 rounded-lg transition-colors font-medium"
                >
                  Send to all stores
                </button>
              </div>
            </div>
          </div>

          {selectedStores.length > 0 && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Selected Stores ({selectedStores.length})
              </label>
              <div className="border rounded-lg p-4 max-h-48 overflow-y-auto bg-gray-50">
                <div className="flex flex-wrap gap-2">
                  {selectedStores.map((store) => (
                    <span
                      key={store}
                      className="bg-[#1e3a5f] text-white px-3 py-1 rounded-full text-sm flex items-center space-x-2"
                    >
                      <span>{store}</span>
                      <button
                        onClick={() => handleRemoveStore(store)}
                        className="hover:bg-white/20 rounded-full p-0.5"
                      >
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-4 pt-4">
            <button
              onClick={() => navigate('/messages')}
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSendMessage}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </div>
      </div>

      {showStoreModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[80vh] flex flex-col">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-2xl font-bold text-gray-800">Select Stores</h2>
              <button
                onClick={() => setShowStoreModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              <div className="space-y-2">
                {availableStores.map((store) => (
                  <label
                    key={store.id}
                    className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedStores.includes(store.code)}
                      onChange={() => handleStoreSelection(store.code)}
                      className="mt-1 w-4 h-4 text-[#1e3a5f] rounded focus:ring-[#1e3a5f]"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{store.code}</div>
                      <div className="text-sm text-gray-600">{store.name}</div>
                      <div className="text-xs text-gray-500">{store.area} - {store.postcode}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowStoreModal(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowStoreModal(false)}
                className="bg-[#1e3a5f] hover:bg-[#2d4a6f] text-white px-6 py-2 rounded-lg transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}

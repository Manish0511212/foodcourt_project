import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Offer } from '../types';
import { Tag, Calendar, Copy, Check } from 'lucide-react';

export default function Offers() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    const { data } = await supabase
      .from('offers')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (data) setOffers(data);
    setLoading(false);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading offers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <Tag className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-2">Special Offers & Deals</h1>
          <p className="text-lg">Save more on your favorite food</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {offers.length === 0 ? (
          <div className="text-center py-12">
            <Tag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No offers available at the moment</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offers.map((offer) => (
              <div key={offer.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
                {offer.image_url && (
                  <div className="h-48 overflow-hidden">
                    <img
                      src={offer.image_url}
                      alt={offer.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="bg-orange-100 text-orange-600 px-3 py-1 rounded-lg font-bold text-2xl">
                      {offer.discount_percentage}% OFF
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{formatDate(offer.valid_until)}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{offer.title}</h3>
                  <p className="text-gray-600 mb-4">{offer.description}</p>

                  {offer.min_order_amount > 0 && (
                    <p className="text-sm text-gray-500 mb-4">
                      Min. order: ₹{offer.min_order_amount}
                    </p>
                  )}

                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between">
                      <div className="bg-gray-100 px-4 py-2 rounded-lg flex-1 mr-2">
                        <p className="text-xs text-gray-500 mb-1">Promo Code</p>
                        <p className="font-mono font-bold text-gray-900">{offer.code}</p>
                      </div>
                      <button
                        onClick={() => copyCode(offer.code)}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-lg transition flex items-center gap-2"
                      >
                        {copiedCode === offer.code ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span className="text-sm">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span className="text-sm">Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

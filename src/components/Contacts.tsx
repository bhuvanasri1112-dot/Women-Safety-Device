import React from 'react';
import { useSafety } from '../context/SafetyContext';
import { Phone, MessageSquare, UserPlus, MoreVertical, Trash2, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const Contacts: React.FC = () => {
  const { contacts, deleteContact } = useSafety();

  return (
    <div className="flex flex-col h-full bg-white pt-12 pb-24 px-6 overflow-y-auto no-scrollbar">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Emergency Contacts</h2>
          <p className="text-gray-500 font-medium text-sm">Trusted people to alert in danger</p>
        </div>
        <button className="w-12 h-12 rounded-2xl bg-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-200">
          <UserPlus size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {contacts.map((contact) => (
          <motion.div 
            key={contact.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative bg-white border border-gray-100 p-4 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-gray-50">
                  <img 
                    src={`https://picsum.photos/seed/${contact.name}/200/200`} 
                    alt={contact.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {contact.isTrusted && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center shadow-sm border-2 border-white">
                    <Heart size={12} fill="currentColor" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-black text-gray-900 tracking-tight">{contact.name}</h3>
                <p className="text-sm font-bold text-gray-500">{contact.phone}</p>
                <div className="flex gap-2 mt-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full">Trusted</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">Family</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                  <Phone size={18} />
                </button>
                <button className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                  <MessageSquare size={18} />
                </button>
              </div>
            </div>

            {/* Actions Overlay (Mock) */}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => deleteContact(contact.id)}
                className="w-8 h-8 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center border border-rose-100"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add New Contact Hint */}
      <div className="mt-8 p-6 rounded-3xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center text-gray-400 gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center">
          <UserPlus size={24} />
        </div>
        <p className="text-sm font-bold uppercase tracking-widest">Add more contacts</p>
      </div>
    </div>
  );
};

export default Contacts;

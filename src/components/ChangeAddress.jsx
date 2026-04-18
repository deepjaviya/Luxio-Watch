import React, { useState } from 'react';


function ChangeAddress({ setAddress, setIsModelOpen }) {
  const [newAddress, setNewAddress] = useState('');

  const onClose = () => {
    if (newAddress.trim()) {
      setAddress(newAddress);
    }
    setIsModelOpen(false);
  };

  return (
    <div className="change-address-container">
      <input
        type="text"
        placeholder="Enter new address"
        className="change-address-input"
        onChange={(e) => setNewAddress(e.target.value)}
        value={newAddress}
      />
      <div className="change-address-buttons">
        <button
          className="change-address-btn cancel"
          onClick={() => setIsModelOpen(false)}
        >
          Cancel
        </button>
        <button className="change-address-btn save" onClick={onClose}>
          Save Address
        </button>
      </div>
    </div>
  );
}

export default ChangeAddress;

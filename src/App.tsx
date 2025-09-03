import React from 'react';

export type AddressData = {
  unitStreetNo?: string;
  streetName?: string;
  suburb?: string;
  state?: string;
  postcode?: string;
  country?: string;
};

export function isAddressValid(a: AddressData): boolean {
  return !!(
    a.unitStreetNo &&
    a.streetName &&
    a.suburb &&
    a.state &&
    a.postcode &&
    a.country
  );
}

type AddressProps = {
  value: AddressData;
  onChange: (next: AddressData) => void;
  onValidityChange?: (valid: boolean) => void;
};

export type AddressRef = {
  isValid: () => boolean;
};

export const Address = React.forwardRef<AddressRef, AddressProps>(
  ({ value, onChange, onValidityChange }, ref) => {
    const handleChange =
      (field: keyof AddressData) => (e: React.ChangeEvent<HTMLInputElement>) =>
        onChange({ ...value, [field]: e.target.value });

    React.useEffect(() => {
      onValidityChange?.(isAddressValid(value));
    }, [value, onValidityChange]);

    React.useImperativeHandle(
      ref,
      () => ({
        isValid: () => isAddressValid(value),
      }),
      [value]
    );

    return (
      <div>
        <div>
          <label>Unit / Street No</label>
          <input
            type="text"
            value={value.unitStreetNo || ''}
            onChange={handleChange('unitStreetNo')}
          />
        </div>
        <div>
          <label>Street Name</label>
          <input
            type="text"
            value={value.streetName || ''}
            onChange={handleChange('streetName')}
          />
        </div>
        <div>
          <label>Suburb</label>
          <input
            type="text"
            value={value.suburb || ''}
            onChange={handleChange('suburb')}
          />
        </div>
        <div>
          <label>State</label>
          <input
            type="text"
            value={value.state || ''}
            onChange={handleChange('state')}
          />
        </div>
        <div>
          <label>Postcode</label>
          <input
            type="text"
            value={value.postcode || ''}
            onChange={handleChange('postcode')}
          />
        </div>
        <div>
          <label>Country</label>
          <input
            type="text"
            value={value.country || ''}
            onChange={handleChange('country')}
          />
        </div>
      </div>
    );
  }
);

export default function App() {
  const initialAddress: AddressData = {
    unitStreetNo: '',
    streetName: '',
    suburb: '',
    state: '',
    postcode: '',
    country: 'Australia',
  };

  const [address, setAddress] = React.useState<AddressData>(initialAddress);
  const [valid, setValid] = React.useState<boolean>(false);
  const ref = React.useRef<AddressRef>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (ref.current?.isValid()) {
      console.log('Submitting:', address);
    } else {
      console.log('Invalid address');
    }
  }

  function resetAddress() {
    setAddress(initialAddress);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Personal Details</h3>
      <Address
        ref={ref}
        value={address}
        onChange={setAddress}
        onValidityChange={setValid}
      />
      <div style={{ marginTop: 8 }}>Valid: {String(valid)}</div>
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button type="submit" disabled={!valid}>
          Submit
        </button>
        <button type="button" onClick={resetAddress}>
          Reset
        </button>
      </div>
    </form>
  );
}

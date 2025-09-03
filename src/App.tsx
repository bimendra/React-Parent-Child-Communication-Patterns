import React from "react";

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

export const Address: React.FC<AddressProps> = ({
  value,
  onChange,
  onValidityChange,
}) => {
  const handleChange =
    (field: keyof AddressData) => (e: React.ChangeEvent<HTMLInputElement>) =>
      onChange({ ...value, [field]: e.target.value });

  React.useEffect(() => {
    onValidityChange?.(isAddressValid(value));
  }, [value, onValidityChange]);

  return (
    <div>
      <div>
        <label>Unit / Street No</label>
        <input
          type="text"
          value={value.unitStreetNo || ""}
          onChange={handleChange("unitStreetNo")}
        />
      </div>
      <div>
        <label>Street Name</label>
        <input
          type="text"
          value={value.streetName || ""}
          onChange={handleChange("streetName")}
        />
      </div>
      <div>
        <label>Suburb</label>
        <input
          type="text"
          value={value.suburb || ""}
          onChange={handleChange("suburb")}
        />
      </div>
      <div>
        <label>State</label>
        <input
          type="text"
          value={value.state || ""}
          onChange={handleChange("state")}
        />
      </div>
      <div>
        <label>Postcode</label>
        <input
          type="text"
          value={value.postcode || ""}
          onChange={handleChange("postcode")}
        />
      </div>
      <div>
        <label>Country</label>
        <input
          type="text"
          value={value.country || ""}
          onChange={handleChange("country")}
        />
      </div>
    </div>
  );
};

export default function App() {
  const initial: AddressData = {
    unitStreetNo: "",
    streetName: "",
    suburb: "",
    state: "",
    postcode: "",
    country: "Australia",
  };
  const [address, setAddress] = React.useState<AddressData>(initial);
  const [valid, setValid] = React.useState<boolean>(false);
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    console.log(address);
  }
  function reset() {
    setAddress(initial);
  }
  return (
    <form onSubmit={handleSubmit}>
      <Address
        value={address}
        onChange={setAddress}
        onValidityChange={setValid}
      />
      <div>Valid: {String(valid)}</div>
      <button type="submit" disabled={!valid}>
        Submit
      </button>
      <button type="button" onClick={reset}>
        Reset
      </button>
    </form>
  );
}

export default function MatchLinkBox() {

  const id = window.location.pathname.split("/").pop();

  const link = `${window.location.origin}/match/${id}`;

  return (
    <div className="bg-gray-100 p-3 rounded mt-4">

      <p className="text-sm">Share Match Link:</p>

      <input
        value={link}
        readOnly
        className="input"
      />

    </div>
  );
}

export default function Card({ children }: any) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
      {children}
    </div>
  );
}
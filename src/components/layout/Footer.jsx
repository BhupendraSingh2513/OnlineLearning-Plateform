export default function Footer() {
  return (
    <footer className="text-center py-3 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
      © {new Date().getFullYear()} LearnHub. All rights reserved.
    </footer>
  );
}

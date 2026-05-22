export default function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'h-6 w-6', md: 'h-10 w-10', lg: 'h-14 w-14' };
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizes[size]} animate-spin rounded-full border-4 border-travel-mint border-t-travel-blue`}
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}

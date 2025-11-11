import PageLayout from '../components/PageLayout';

interface ComingSoonProps {
  title: string;
}

export default function ComingSoon({ title }: ComingSoonProps) {
  return (
    <PageLayout>
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{title}</h1>
          <p className="text-xl text-gray-600">This page is coming soon.</p>
        </div>
      </div>
    </PageLayout>
  );
}

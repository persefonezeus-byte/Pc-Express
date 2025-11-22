
import React from 'react';
import CheckIcon from './icons/CheckIcon';

interface FeatureSectionProps {
  title: string;
  highlight: string;
  features: string[];
  imageUrl: string;
  imageAlt: string;
  reverse?: boolean;
}

const FeatureSection: React.FC<FeatureSectionProps> = ({ title, highlight, features, imageUrl, imageAlt, reverse = false }) => {
  const textContent = (
    <div className="flex flex-col justify-center space-y-6">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
        {title} <span className="text-teal-500">{highlight}</span>
      </h2>
      <ul className="space-y-4 text-gray-600">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <div className="bg-green-500 rounded-full p-1 mr-4 mt-1 flex-shrink-0">
              <CheckIcon className="w-4 h-4 text-white" />
            </div>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  const imageContent = (
    <div className="flex items-center justify-center">
      <img src={imageUrl} alt={imageAlt} className="rounded-lg shadow-xl w-full h-auto object-cover" />
    </div>
  );

  return (
    <section className="py-16 md:py-24 bg-gray-50 odd:bg-white">
      <div className="container mx-auto px-6">
        <div className={`grid md:grid-cols-2 gap-12 items-center ${reverse ? 'md:grid-flow-col-dense' : ''}`}>
          {reverse ? (
            <>
              {imageContent}
              {textContent}
            </>
          ) : (
            <>
              {textContent}
              {imageContent}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;

'use client';

import React, { useState, useEffect } from 'react';
import { Search, BookOpen, Calendar, Eye, Heart, ChevronRight, X } from 'lucide-react';
import { journals, Journal } from '../data/journals';

const JournalLibrary = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedJournal, setSelectedJournal] = useState<Journal | null>(null);
  const [showCarouselPopup, setShowCarouselPopup] = useState(false);
  const [carouselShown, setCarouselShown] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500 && !carouselShown && currentPage === 'home') {
        setShowCarouselPopup(true);
        setCarouselShown(true);
        setTimeout(() => {
          setShowCarouselPopup(false);
        }, 5000);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [carouselShown, currentPage]);

  const filteredJournals = journals.filter(journal =>
    journal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    journal.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    journal.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const latestJournals = [...journals].sort((a, b) => 
    new Date(b.dateModified || b.date).getTime() - new Date(a.dateModified || a.date).getTime()
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Navigation with Schema.org markup */}
      <nav className="bg-white/30 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-200/30" role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-8 h-8 text-cyan-400" aria-hidden="true" />
            <h1 className="text-2xl font-bold text-gray-800">Journal Library</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setShowContactForm(true)}
              className="text-gray-600 hover:text-cyan-600 transition-colors font-medium"
              aria-label="Contact Us"
            >
              Contact Us
            </button>
            <button 
              onClick={() => setCurrentPage('latest')}
              className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 py-3 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:scale-105 duration-200"
              aria-label="View Latest Journals"
            >
              <BookOpen className="w-5 h-5" aria-hidden="true" />
              <span>Latest Journals</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section with microdata */}
      <section className="max-w-7xl mx-auto px-6 py-12" itemScope itemType="https://schema.org/WebSite">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-800 mb-6 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent" itemProp="name">
            Discover Knowledge
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" itemProp="description">
            Explore our comprehensive collection of academic journals and research papers
          </p>
        </div>

        {/* Enhanced Search Bar with schema markup */}
        <div className="max-w-2xl mx-auto mb-12" itemScope itemType="https://schema.org/SearchBox">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" aria-hidden="true" />
            <input
              type="search"
              placeholder="Search journals, topics, or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-300 bg-white/30 backdrop-blur-sm text-gray-800 placeholder-gray-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30 outline-none transition-all shadow-lg"
              itemProp="query-input"
              aria-label="Search journals and research papers"
            />
          </div>
        </div>
      </section>

      {/* Journals Grid with structured data */}
      <section className="max-w-7xl mx-auto px-6 pb-12" itemScope itemType="https://schema.org/CollectionPage">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" itemProp="mainEntity" itemScope itemType="https://schema.org/ItemList">
          {filteredJournals.map((journal, index) => (
            <article 
              key={journal.id}
              className="bg-white/30 backdrop-blur-sm border border-gray-300/30 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 overflow-hidden group hover:scale-105 hover:border-cyan-500/50 h-entry"
              itemScope 
              itemType="https://schema.org/ScholarlyArticle"
              itemProp="itemListElement"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span 
                    className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-700 border border-cyan-500/30 rounded-full text-sm font-medium"
                    itemProp="genre"
                  >
                    {journal.category}
                  </span>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Heart className="w-4 h-4" aria-hidden="true" />
                    <span className="text-sm" itemProp="interactionStatistic" itemScope itemType="https://schema.org/InteractionCounter">
                      <meta itemProp="interactionType" content="https://schema.org/LikeAction" />
                      <span itemProp="userInteractionCount">{journal.likes}</span>
                    </span>
                  </div>
                </div>
                
                <h3 
                  onClick={() => window.location.href = `/journal/${journal.id}`}
                  className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 cursor-pointer hover:text-cyan-600 transition-colors p-name"
                  itemProp="headline"
                >
                  {journal.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3 p-summary" itemProp="description">
                  {journal.description}
                </p>

                {/* Authors */}
                {journal.authors && (
                  <div className="mb-3" itemProp="author" itemScope itemType="https://schema.org/Person">
                    <span className="text-sm text-gray-600">
                      By: {journal.authors.map((author, idx) => (
                        <span key={idx} itemProp="name" className="p-author">
                          {author.name}
                          {author.affiliation && (
                            <span className="text-xs text-gray-500"> ({author.affiliation})</span>
                          )}
                          {idx < journal.authors.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </span>
                  </div>
                )}

                {/* Keywords */}
                {journal.keywords && (
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-1">
                      {journal.keywords.slice(0, 3).map((keyword, idx) => (
                        <span 
                          key={idx} 
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                          itemProp="keywords"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <time 
                      dateTime={journal.date} 
                      itemProp="datePublished"
                      className="dt-published"
                    >
                      {new Date(journal.date).toLocaleDateString()}
                    </time>
                  </span>
                  <span className="flex items-center space-x-1" itemProp="timeRequired" content={journal.readTime}>
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>{journal.readTime}</span>
                  </span>
                </div>

                {/* Hidden schema data */}
                <meta itemProp="url" content={`https://your-domain.com/journal/${journal.id}`} />
                <meta itemProp="mainEntityOfPage" content={`https://your-domain.com/journal/${journal.id}`} />
                {journal.doi && <meta itemProp="doi" content={journal.doi} />}
                <div itemProp="publisher" itemScope itemType="https://schema.org/Organization" style={{display: 'none'}}>
                  <meta itemProp="name" content="Journal Library" />
                </div>
                <meta itemProp="isAccessibleForFree" content="true" />
              </div>
            </article>
          ))}
        </div>

        {/* No results message */}
        {filteredJournals.length === 0 && searchTerm && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No journals found matching your search criteria.</p>
            <button 
              onClick={() => setSearchTerm('')}
              className="mt-4 text-cyan-600 hover:text-cyan-700 font-medium"
            >
              Clear search and view all journals
            </button>
          </div>
        )}
      </section>

      {/* Timed Carousel Popup */}
      {showCarouselPopup && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className="bg-white/40 backdrop-blur-md border border-gray-300/30 rounded-2xl shadow-2xl p-4 max-w-sm transform transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-800">Latest Journals</h4>
              <button
                onClick={() => setShowCarouselPopup(false)}
                className="p-1 hover:bg-gray-600/30 rounded-full transition-colors"
                aria-label="Close popup"
              >
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="space-y-2 mb-3">
              {latestJournals.slice(0, 2).map(journal => (
                <div 
                  key={journal.id}
                  onClick={() => window.location.href = `/journal/${journal.id}`}
                  className="p-3 rounded-lg hover:bg-gray-200/30 cursor-pointer transition-colors"
                >
                  <h5 className="font-medium text-sm text-gray-800 line-clamp-1">
                    {journal.title}
                  </h5>
                  <p className="text-xs text-gray-600 line-clamp-1">
                    {journal.category} • {journal.readTime}
                  </p>
                </div>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage('latest')}
              className="w-full text-center text-cyan-600 hover:text-cyan-700 text-sm font-medium transition-colors"
            >
              View All Latest →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalLibrary;

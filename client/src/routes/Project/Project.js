import React, {useState} from 'react';
import {Link} from 'react-router-dom';
// import * as FaIcons from 'react-icons/fa';

// import SectionTitle from '../../components/SectionTitle/SectionTitle';
// import ProjectCard from '../../components/ProjectCard/ProjectCard';

import projectData from '../../assets/data/project';
import './Project.css';

/** Case-insensitive match of the search text against every string field of a project (replaces react-filter-search). */
function matches(project, search) {
    const q = search.trim().toLowerCase();
    return !q || JSON.stringify(project).toLowerCase().includes(q);
}

function Project() {
    const [search, setSearch] = useState('');

    return (
    <>
        <section aria-label='project search bar' id='search'>
            <div className='search-container'>
                <div className='styled-input'>
                    <input type='search' id='search' placeholder='' name='search' value={search} onChange={e => setSearch(e.target.value)} required/>
                    <label>Search</label>
                </div>
            </div>
        </section>

        <section aria-label='project result gallery' id='gallery'>
            <div className='gallery-container'>
                {(() => {
                    const results = projectData.filter(p => matches(p, search));
                    return (
                    <>
                        {results.map(i => (
                            <div key={i.id} className='card-container'> {/* animated-border */}
                            {/* // <pre>{JSON.stringify(i, null, 2)}</pre> */}
                                <div>
                                    <Link to={i.path.demo}>
                                        {i.img ? <img className='card-image' src={i.img} alt={i.title} loading='lazy'></img> : null}
                                    </Link>

                                    <div className='card-header'>
                                        <p className='card-title'>{i.title}</p>
                                    </div>

                                    <p className='card-description'>{i.desc}</p>
                                </div>

                                <div>
                                    <div className='card-content'>
                                        <p className='project-tech-stack'>
                                            {i.tech.map((tech, index) => (
                                                <span key={index}>
                                                    <a href={tech.src}>{tech.title}</a>
                                                </span>
                                            ))}
                                        </p>
                                    </div>

                                    <div className='card-footer'>
                                        <span>
                                            <a href={i.path.git}>Github{/* <FaIcons.FaGithub /> */}</a>
                                        </span>

                                        <span>
                                            <Link to={i.path.demo}>Demo{/* <FaIcons.FaExternalLinkAlt /> */}</Link>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </>
                    );
                })()}
            </div>
        </section>
    </>
    );
}

export default Project;
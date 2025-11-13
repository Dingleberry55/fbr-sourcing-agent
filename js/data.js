// data.js - Mock candidate data for FBR Sourcing Agent
// Role: AI Server Engineer - BigBox

console.log('[Data] Loading mock candidate data...');

// Mock candidates tailored for AI Server Engineer - BigBox role
const MOCK_CANDIDATES = [
    {
        id: 'CAND-001',
        name: 'Alex Chen',
        email: 'alex.chen@email.com',
        phone: '+1-555-0101',
        location: 'Menlo Park, CA',
        source: 'Referral',
        appliedDate: '2024-11-10',
        status: 'pending',
        aiCategory: null,
        aiEvaluation: null,
        profile: {
            summary: 'Staff AI Infrastructure Engineer with 9 years of experience building large-scale ML serving systems. Led infrastructure team at Google serving 10B+ daily inference requests with 99.99% uptime. Expert in model optimization, distributed systems, and GPU acceleration.',
            experience: [
                {
                    company: 'Google',
                    title: 'Staff Software Engineer - AI Infrastructure',
                    duration: '2020 - Present',
                    description: 'Led team of 8 engineers building TensorFlow Serving infrastructure for Google Search and Ads. Optimized model inference latency by 65% using TensorRT and custom CUDA kernels. Architected multi-region serving system handling 10B+ requests/day. Implemented dynamic batching and model versioning for A/B testing.'
                },
                {
                    company: 'NVIDIA',
                    title: 'Senior Software Engineer - AI Inference',
                    duration: '2017 - 2020',
                    description: 'Developed TensorRT optimization engine for deep learning inference. Built benchmark suite for measuring GPU utilization and throughput. Optimized ResNet-50 inference from 15ms to 3ms on V100 GPUs. Worked directly with customers on model deployment.'
                },
                {
                    company: 'Amazon',
                    title: 'Software Engineer - AWS SageMaker',
                    duration: '2015 - 2017',
                    description: 'Built multi-model serving endpoints for SageMaker. Implemented auto-scaling based on request patterns. Reduced cold start times by 80% through container optimization.'
                }
            ],
            education: [
                {
                    degree: 'MS in Computer Science',
                    school: 'Stanford University',
                    year: '2015',
                    details: 'Focus: Distributed Systems and High-Performance Computing'
                },
                {
                    degree: 'BS in Computer Engineering',
                    school: 'UC Berkeley',
                    year: '2013'
                }
            ],
            skills: ['C++', 'Python', 'CUDA', 'TensorRT', 'ONNX Runtime', 'Kubernetes', 'Docker', 'gRPC', 'Prometheus', 'Grafana', 'PyTorch', 'TensorFlow', 'AWS', 'GCP', 'Distributed Systems'],
            certifications: ['AWS Solutions Architect Professional', 'NVIDIA Deep Learning Institute'],
            publications: [
                'Optimizing Deep Learning Inference at Scale (SysML 2021)',
                'Dynamic Batching for ML Serving Systems (MLSys 2022)'
            ]
        },
        resume: {
            url: 'mock-resume-001.pdf',
            text: 'Alex Chen - Staff AI Infrastructure Engineer...'
        }
    },
    {
        id: 'CAND-002',
        name: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+1-555-0102',
        location: 'Seattle, WA',
        source: 'LinkedIn',
        appliedDate: '2024-11-08',
        status: 'pending',
        aiCategory: null,
        aiEvaluation: null,
        profile: {
            summary: 'Senior Infrastructure Engineer with 7 years of experience in distributed systems and model serving. Built Microsoft Azure ML inference platform serving 5B+ requests/day. Strong background in Kubernetes, service mesh, and performance optimization.',
            experience: [
                {
                    company: 'Microsoft',
                    title: 'Senior Software Engineer - Azure ML',
                    duration: '2019 - Present',
                    description: 'Built real-time inference platform for Azure Machine Learning. Designed multi-tenant serving infrastructure using Kubernetes and Istio. Implemented request routing with sub-10ms latency. Reduced infrastructure costs by 40% through resource optimization.'
                },
                {
                    company: 'Uber',
                    title: 'Software Engineer - ML Platform',
                    duration: '2017 - 2019',
                    description: 'Developed Michelangelo inference service for real-time predictions. Built feature store for serving pre-computed features. Implemented model monitoring and automated rollback system.'
                }
            ],
            education: [
                {
                    degree: 'MS in Computer Science',
                    school: 'Carnegie Mellon University',
                    year: '2017'
                },
                {
                    degree: 'BS in Computer Science',
                    school: 'IIT Bombay',
                    year: '2015'
                }
            ],
            skills: ['Python', 'Go', 'Kubernetes', 'Docker', 'Istio', 'gRPC', 'PyTorch', 'ONNX', 'Redis', 'Kafka', 'Prometheus', 'Azure', 'Terraform'],
            certifications: ['Certified Kubernetes Administrator'],
            publications: []
        },
        resume: {
            url: 'mock-resume-002.pdf',
            text: 'Priya Sharma - Senior Infrastructure Engineer...'
        }
    },
    {
        id: 'CAND-003',
        name: 'Marcus Johnson',
        email: 'marcus.johnson@email.com',
        phone: '+1-555-0103',
        location: 'Austin, TX',
        source: 'Inbound',
        appliedDate: '2024-11-12',
        status: 'pending',
        aiCategory: null,
        aiEvaluation: null,
        profile: {
            summary: 'ML Infrastructure Engineer with 5 years of experience. Worked on model deployment pipelines and monitoring systems. Good knowledge of Python, Docker, and cloud platforms but limited experience with large-scale serving systems.',
            experience: [
                {
                    company: 'Tesla',
                    title: 'ML Infrastructure Engineer',
                    duration: '2021 - Present',
                    description: 'Built CI/CD pipelines for model deployment in Autopilot. Implemented monitoring dashboards using Grafana. Set up Docker containers for model training. Worked with data engineering team on feature pipelines.'
                },
                {
                    company: 'Startup AI Inc',
                    title: 'Software Engineer',
                    duration: '2019 - 2021',
                    description: 'Developed REST APIs for model predictions. Deployed models using Flask and Docker. Set up basic Kubernetes cluster. Helped with model versioning.'
                }
            ],
            education: [
                {
                    degree: 'BS in Computer Science',
                    school: 'University of Texas',
                    year: '2019'
                }
            ],
            skills: ['Python', 'Docker', 'Kubernetes', 'Flask', 'PyTorch', 'AWS', 'Git', 'Jenkins'],
            certifications: [],
            publications: []
        },
        resume: {
            url: 'mock-resume-003.pdf',
            text: 'Marcus Johnson - ML Infrastructure Engineer...'
        }
    },
    {
        id: 'CAND-004',
        name: 'Yuki Tanaka',
        email: 'yuki.tanaka@email.com',
        phone: '+1-555-0104',
        location: 'San Jose, CA',
        source: 'Referral',
        appliedDate: '2024-11-09',
        status: 'pending',
        aiCategory: null,
        aiEvaluation: null,
        profile: {
            summary: 'Senior Systems Engineer with 8 years at Meta building infrastructure for Ads ranking models. Deep expertise in model serving, C++/Python optimization, and production ML systems. Led migration to unified serving platform saving $50M annually.',
            experience: [
                {
                    company: 'Meta',
                    title: 'Senior Software Engineer - Ads Ranking Infrastructure',
                    duration: '2018 - Present',
                    description: 'Built low-latency serving system for Ads ranking models processing 100M+ QPS. Optimized C++ inference code reducing p99 latency from 50ms to 8ms. Implemented model compression techniques (quantization, pruning) achieving 4x speedup. Led cross-functional team of 12 engineers migrating legacy systems.'
                },
                {
                    company: 'LinkedIn',
                    title: 'Software Engineer - Feed Ranking',
                    duration: '2016 - 2018',
                    description: 'Developed real-time feature computation system for feed ranking. Built serving infrastructure handling 5M+ RPS. Implemented A/B testing framework for model experiments.'
                }
            ],
            education: [
                {
                    degree: 'MS in Computer Science',
                    school: 'University of Tokyo',
                    year: '2016'
                },
                {
                    degree: 'BS in Computer Engineering',
                    school: 'Kyoto University',
                    year: '2014'
                }
            ],
            skills: ['C++', 'Python', 'PyTorch', 'Caffe2', 'gRPC', 'Thrift', 'Buck', 'Folly', 'fbthrift', 'ODS', 'Scuba', 'Model Optimization', 'Distributed Systems'],
            certifications: [],
            publications: [
                'Efficient Model Serving at Meta Scale (OSDI 2022)'
            ]
        },
        resume: {
            url: 'mock-resume-004.pdf',
            text: 'Yuki Tanaka - Senior Systems Engineer...'
        }
    },
    {
        id: 'CAND-005',
        name: 'Sarah Mitchell',
        email: 'sarah.mitchell@email.com',
        phone: '+1-555-0105',
        location: 'Boston, MA',
        source: 'Inbound',
        appliedDate: '2024-11-11',
        status: 'pending',
        aiCategory: null,
        aiEvaluation: null,
        profile: {
            summary: 'Data Scientist with 4 years of experience building ML models. Strong Python and scikit-learn skills. Limited infrastructure or production systems experience. Focused primarily on model development rather than deployment.',
            experience: [
                {
                    company: 'Financial Services Co',
                    title: 'Senior Data Scientist',
                    duration: '2022 - Present',
                    description: 'Built predictive models for fraud detection using scikit-learn and XGBoost. Performed feature engineering and model evaluation. Presented results to stakeholders. Worked with engineering team on model handoff.'
                },
                {
                    company: 'Analytics Startup',
                    title: 'Data Scientist',
                    duration: '2020 - 2022',
                    description: 'Developed customer churn models. Created data visualizations using Tableau. Conducted A/B test analysis. Built prototypes in Jupyter notebooks.'
                }
            ],
            education: [
                {
                    degree: 'MS in Statistics',
                    school: 'Boston University',
                    year: '2020'
                },
                {
                    degree: 'BS in Mathematics',
                    school: 'MIT',
                    year: '2018'
                }
            ],
            skills: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'SQL', 'R', 'Tableau', 'Jupyter'],
            certifications: [],
            publications: []
        },
        resume: {
            url: 'mock-resume-005.pdf',
            text: 'Sarah Mitchell - Data Scientist...'
        }
    },
    {
        id: 'CAND-006',
        name: 'Carlos Rodriguez',
        email: 'carlos.rodriguez@email.com',
        phone: '+1-555-0106',
        location: 'Mountain View, CA',
        source: 'LinkedIn',
        appliedDate: '2024-11-07',
        status: 'pending',
        aiCategory: null,
        aiEvaluation: null,
        profile: {
            summary: 'Distinguished Engineer with 12 years building hyperscale ML infrastructure. Created model serving framework at Twitter handling 50B+ daily inferences. Expert in C++, CUDA, and distributed systems. Published 8 papers on ML systems optimization.',
            experience: [
                {
                    company: 'Twitter',
                    title: 'Distinguished Engineer - ML Platform',
                    duration: '2018 - Present',
                    description: 'Architected Cortex ML serving platform powering timeline ranking, recommendations, and ads. Reduced inference latency by 10x through custom GPU kernels and model quantization. Led team of 25 engineers. Designed multi-datacenter replication with 99.999% availability.'
                },
                {
                    company: 'Meta',
                    title: 'Staff Engineer - PyTorch Production',
                    duration: '2015 - 2018',
                    description: 'Core contributor to PyTorch production deployment systems. Built inference optimization library used across Meta. Designed hardware-aware model compilation pipeline.'
                },
                {
                    company: 'Google',
                    title: 'Senior Software Engineer - TPU Infrastructure',
                    duration: '2012 - 2015',
                    description: 'Developed TPU compiler optimizations for TensorFlow. Built distributed training framework. Optimized BERT inference on TPU v3.'
                }
            ],
            education: [
                {
                    degree: 'PhD in Computer Science',
                    school: 'MIT',
                    year: '2012',
                    details: 'Thesis: High-Performance Computing for Machine Learning Workloads'
                },
                {
                    degree: 'MS in Computer Science',
                    school: 'Stanford University',
                    year: '2008'
                }
            ],
            skills: ['C++', 'CUDA', 'Python', 'Rust', 'TensorRT', 'TVM', 'MLIR', 'Triton', 'Kubernetes', 'gRPC', 'Distributed Systems', 'GPU Optimization', 'Model Compression'],
            certifications: [],
            publications: [
                'Cortex: Twitter\'s ML Serving Infrastructure (OSDI 2023)',
                'Hardware-Aware Neural Network Compilation (MLSys 2021)',
                'Efficient Transformer Inference on GPUs (NeurIPS 2020)'
            ]
        },
        resume: {
            url: 'mock-resume-006.pdf',
            text: 'Carlos Rodriguez - Distinguished Engineer...'
        }
    },
    {
        id: 'CAND-007',
        name: 'Jennifer Park',
        email: 'jennifer.park@email.com',
        phone: '+1-555-0107',
        location: 'Palo Alto, CA',
        source: 'Referral',
        appliedDate: '2024-11-06',
        status: 'pending',
        aiCategory: null,
        aiEvaluation: null,
        profile: {
            summary: 'Frontend Engineer with 6 years of experience. Strong React and JavaScript skills. No backend or infrastructure experience. Has worked on ML-powered features but only on the UI layer.',
            experience: [
                {
                    company: 'SaaS Company',
                    title: 'Senior Frontend Engineer',
                    duration: '2020 - Present',
                    description: 'Built React dashboard for ML model monitoring. Implemented data visualization using D3.js. Created responsive UI components. Worked with design team on user experience.'
                },
                {
                    company: 'E-commerce Startup',
                    title: 'Frontend Developer',
                    duration: '2018 - 2020',
                    description: 'Developed product recommendation widget using React. Built checkout flow. Optimized page load performance. Integrated with REST APIs.'
                }
            ],
            education: [
                {
                    degree: 'BS in Computer Science',
                    school: 'Stanford University',
                    year: '2018'
                }
            ],
            skills: ['JavaScript', 'React', 'TypeScript', 'HTML', 'CSS', 'D3.js', 'Redux', 'Webpack'],
            certifications: [],
            publications: []
        },
        resume: {
            url: 'mock-resume-007.pdf',
            text: 'Jennifer Park - Frontend Engineer...'
        }
    },
    {
        id: 'CAND-008',
        name: 'Ahmed Hassan',
        email: 'ahmed.hassan@email.com',
        phone: '+1-555-0108',
        location: 'Redmond, WA',
        source: 'Inbound',
        appliedDate: '2024-11-13',
        status: 'pending',
        aiCategory: null,
        aiEvaluation: null,
        profile: {
            summary: 'Staff Engineer with 10 years building AI model serving systems. Led DeepMind\'s inference platform for AlphaFold and other research models. Expert in GPU optimization, model quantization, and low-latency serving. Strong C++ and CUDA background.',
            experience: [
                {
                    company: 'DeepMind',
                    title: 'Staff Research Engineer - Serving Infrastructure',
                    duration: '2019 - Present',
                    description: 'Built production serving system for AlphaFold2 processing 10M+ protein predictions. Optimized JAX models for TPU/GPU inference achieving 50x speedup. Designed multi-model serving framework used by 100+ research teams. Implemented dynamic batching and priority scheduling.'
                },
                {
                    company: 'OpenAI',
                    title: 'Senior Infrastructure Engineer',
                    duration: '2016 - 2019',
                    description: 'Built GPT-2 and GPT-3 inference infrastructure. Optimized transformer models using FP16 and INT8 quantization. Implemented distributed serving across 100+ GPUs. Reduced inference cost by 80% through optimization.'
                },
                {
                    company: 'Apple',
                    title: 'Software Engineer - Core ML',
                    duration: '2014 - 2016',
                    description: 'Developed on-device ML inference engine for iOS. Optimized models for Apple Silicon. Built conversion pipeline from TensorFlow to Core ML.'
                }
            ],
            education: [
                {
                    degree: 'PhD in Computer Science',
                    school: 'UC Berkeley',
                    year: '2014',
                    details: 'Thesis: Efficient Neural Network Inference on Resource-Constrained Devices'
                },
                {
                    degree: 'MS in Computer Science',
                    school: 'Cambridge University',
                    year: '2010'
                }
            ],
            skills: ['C++', 'CUDA', 'Python', 'JAX', 'TensorFlow', 'PyTorch', 'TensorRT', 'ONNX Runtime', 'TPU', 'Triton', 'Model Quantization', 'Distributed Systems', 'gRPC', 'Kubernetes'],
            certifications: [],
            publications: [
                'Scaling AlphaFold Inference to Production (Nature 2023)',
                'Efficient Transformer Serving with Dynamic Batching (MLSys 2020)',
                'Neural Network Quantization: Theory and Practice (ICML 2018)'
            ]
        },
        resume: {
            url: 'mock-resume-008.pdf',
            text: 'Ahmed Hassan - Staff Engineer...'
        }
    },
    {
        id: 'CAND-009',
        name: 'Rachel Kim',
        email: 'rachel.kim@email.com',
        phone: '+1-555-0109',
        location: 'New York, NY',
        source: 'LinkedIn',
        appliedDate: '2024-11-05',
        status: 'pending',
        aiCategory: null,
        aiEvaluation: null,
        profile: {
            summary: 'Junior DevOps Engineer with 2 years of experience. Basic Kubernetes and Docker knowledge. Limited experience with ML systems or large-scale infrastructure. Still learning distributed systems concepts.',
            experience: [
                {
                    company: 'Tech Startup',
                    title: 'DevOps Engineer',
                    duration: '2022 - Present',
                    description: 'Manage Kubernetes cluster for web applications. Set up CI/CD pipelines using GitHub Actions. Deploy microservices using Docker. Monitor systems with basic Prometheus dashboards.'
                },
                {
                    company: 'University Research Lab',
                    title: 'IT Intern',
                    duration: '2021 - 2022',
                    description: 'Helped deploy ML models for research projects. Wrote bash scripts for automation. Set up development environments.'
                }
            ],
            education: [
                {
                    degree: 'BS in Computer Science',
                    school: 'NYU',
                    year: '2022'
                }
            ],
            skills: ['Python', 'Bash', 'Docker', 'Kubernetes', 'Git', 'Jenkins', 'Linux'],
            certifications: [],
            publications: []
        },
        resume: {
            url: 'mock-resume-009.pdf',
            text: 'Rachel Kim - Junior DevOps Engineer...'
        }
    },
    {
        id: 'CAND-010',
        name: 'Thomas Anderson',
        email: 'thomas.anderson@email.com',
        phone: '+1-555-0110',
        location: 'San Francisco, CA',
        source: 'Referral',
        appliedDate: '2024-11-04',
        status: 'pending',
        aiCategory: null,
        aiEvaluation: null,
        profile: {
            summary: 'Senior Backend Engineer with 6 years building API services. Strong Java and Spring Boot background. Some experience with Docker and Kubernetes but no ML or GPU experience. Focuses on traditional CRUD applications.',
            experience: [
                {
                    company: 'Financial Tech Company',
                    title: 'Senior Backend Engineer',
                    duration: '2020 - Present',
                    description: 'Built REST APIs using Java Spring Boot for trading platform. Designed PostgreSQL schemas. Implemented caching with Redis. Worked on payment processing system handling 1M+ transactions/day.'
                },
                {
                    company: 'E-commerce Platform',
                    title: 'Backend Engineer',
                    duration: '2018 - 2020',
                    description: 'Developed microservices for order management. Built integration with third-party payment providers. Implemented message queues using RabbitMQ.'
                }
            ],
            education: [
                {
                    degree: 'MS in Computer Science',
                    school: 'USC',
                    year: '2018'
                },
                {
                    degree: 'BS in Software Engineering',
                    school: 'University of Washington',
                    year: '2016'
                }
            ],
            skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'RabbitMQ', 'AWS'],
            certifications: ['Oracle Certified Java Programmer'],
            publications: []
        },
        resume: {
            url: 'mock-resume-010.pdf',
            text: 'Thomas Anderson - Senior Backend Engineer...'
        }
    }
];

console.log(`[Data] Loaded ${MOCK_CANDIDATES.length} mock candidates for AI Server Engineer - BigBox role`);

/**
 * Get all candidates
 * @returns {Array} Array of all candidates
 */
function getAllCandidates() {
    console.log('[Data] Returning all candidates');
    return deepClone(MOCK_CANDIDATES);
}

/**
 * Get candidate by ID
 * @param {string} id - Candidate ID
 * @returns {Object|null} Candidate object or null
 */
function getCandidateById(id) {
    console.log('[Data] Getting candidate by ID:', id);
    const candidate = MOCK_CANDIDATES.find(c => c.id === id);
    return candidate ? deepClone(candidate) : null;
}

/**
 * Update candidate data
 * @param {string} id - Candidate ID
 * @param {Object} updates - Updates to apply
 * @returns {Object} Updated candidate
 */
function updateCandidate(id, updates) {
    console.log('[Data] Updating candidate:', id, 'with updates:', updates);
    const index = MOCK_CANDIDATES.findIndex(c => c.id === id);
    if (index !== -1) {
        MOCK_CANDIDATES[index] = { ...MOCK_CANDIDATES[index], ...updates };
        console.log('[Data] Candidate updated successfully');
        return deepClone(MOCK_CANDIDATES[index]);
    }
    console.warn('[Data] Candidate not found:', id);
    return null;
}

/**
 * Get candidates by filter
 * @param {Function} filterFn - Filter function
 * @returns {Array} Filtered candidates
 */
function filterCandidates(filterFn) {
    console.log('[Data] Filtering candidates');
    const filtered = MOCK_CANDIDATES.filter(filterFn);
    console.log('[Data] Found', filtered.length, 'matching candidates');
    return deepClone(filtered);
}

console.log('[Data] Mock candidate data loaded successfully');

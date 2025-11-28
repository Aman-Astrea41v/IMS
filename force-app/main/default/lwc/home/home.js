import { LightningElement,track } from 'lwc';

export default class Home extends LightningElement {
     @track steps = [
        {
            id: '1',
            type: 'web',
            title: 'Web Fundamentals',
            description: 'Master the core technologies that power the web',
            subtext: '2 subtopics',
            expanded: false,
            subTopics: [
                {
                    id: 'st1',
                    title: 'HTML Basics',
                    description: 'Learn the structure and semantics of HTML, the backbone of web pages.',
                    expanded: false,
                    resources: [
                        { 
                            id: 'r1', 
                            title: 'HTML Introduction', 
                            type: 'Notes', 
                            resourceType: 'note'
                        },
                        { 
                            id: 'r2', 
                            title: 'HTML Tutorial Video', 
                            type: 'Video', 
                            resourceType: 'video'
                        },
                        { 
                            id: 'r3', 
                            title: 'MDN HTML Guide', 
                            type: 'Documentation', 
                            resourceType: 'doc'
                        }
                    ]
                },
                {
                    id: 'st1b',
                    title: 'CSS Styling',
                    description: 'Master the art of styling web pages with CSS.',
                    expanded: false,
                    resources: [
                        { 
                            id: 'r1b', 
                            title: 'CSS Basics', 
                            type: 'Notes', 
                            resourceType: 'note'
                        },
                        { 
                            id: 'r1c', 
                            title: 'CSS Flexbox Guide', 
                            type: 'Documentation', 
                            resourceType: 'doc'
                        }
                    ]
                }
            ]
        },
        {
            id: '2',
            type: 'js',
            title: 'JavaScript Essentials',
            description: 'Learn the programming language of the web',
            subtext: '2 subtopics',
            expanded: false,
            subTopics: [
                {
                    id: 'st2',
                    title: 'ES6 Features',
                    description: 'Modern JavaScript features and syntax.',
                    expanded: false,
                    resources: [
                        { 
                            id: 'r4', 
                            title: 'Arrow Functions Guide', 
                            type: 'Notes', 
                            resourceType: 'note'
                        },
                        { 
                            id: 'r5', 
                            title: 'ES6 Video Tutorial', 
                            type: 'Video', 
                            resourceType: 'video'
                        }
                    ]
                },
                {
                    id: 'st2b',
                    title: 'Async Programming',
                    description: 'Promises, async/await, and asynchronous JavaScript.',
                    expanded: false,
                    resources: [
                        { 
                            id: 'r6', 
                            title: 'Async JavaScript', 
                            type: 'Documentation', 
                            resourceType: 'doc'
                        },
                        { 
                            id: 'r6b', 
                            title: 'Promises Deep Dive', 
                            type: 'Video', 
                            resourceType: 'video'
                        }
                    ]
                }
            ]
        },
        {
            id: '3',
            type: 'react',
            title: 'React Framework',
            description: 'Build modern user interfaces with React',
            subtext: '2 subtopics',
            expanded: false,
            subTopics: [
                {
                    id: 'st3',
                    title: 'Components & Props',
                    description: 'Building blocks of React applications.',
                    expanded: false,
                    resources: [
                        { 
                            id: 'r7', 
                            title: 'React Documentation', 
                            type: 'Documentation', 
                            resourceType: 'doc'
                        },
                        { 
                            id: 'r8', 
                            title: 'Component Tutorial', 
                            type: 'Video', 
                            resourceType: 'video'
                        }
                    ]
                },
                {
                    id: 'st3b',
                    title: 'Hooks & State',
                    description: 'Modern React state management with hooks.',
                    expanded: false,
                    resources: [
                        { 
                            id: 'r9', 
                            title: 'Hooks Guide', 
                            type: 'Notes', 
                            resourceType: 'note'
                        },
                        { 
                            id: 'r9b', 
                            title: 'useState Deep Dive', 
                            type: 'Documentation', 
                            resourceType: 'doc'
                        }
                    ]
                }
            ]
        }
    ];

    /**
     * Handle card click to toggle expansion
     */
    handleCardClick(event) {
        const stepId = event.currentTarget.dataset.id;
        
        this.steps = this.steps.map(step => {
            if (step.id === stepId) {
                return { 
                    ...step, 
                    expanded: !step.expanded
                };
            }
            return step;
        });
    }

    /**
     * Handle subtopic click to toggle resources visibility
     */
    handleSubTopicClick(event) {
        event.stopPropagation();
        const stepId = event.currentTarget.dataset.stepId;
        const subtopicId = event.currentTarget.dataset.subtopicId;
        
        this.steps = this.steps.map(step => {
            if (step.id === stepId) {
                const updatedSubTopics = step.subTopics.map(subTopic => {
                    if (subTopic.id === subtopicId) {
                        return {
                            ...subTopic,
                            expanded: !subTopic.expanded
                        };
                    }
                    return subTopic;
                });
                return { ...step, subTopics: updatedSubTopics };
            }
            return step;
        });
    }

    /**
     * Computed property to check if step is Web type
     */
    get isWebType() {
        return (type) => type === 'web';
    }

    /**
     * Computed property to check if step is JS type
     */
    get isJSType() {
        return (type) => type === 'js';
    }

    /**
     * Computed property to check if step is React type
     */
    get isReactType() {
        return (type) => type === 'react';
    }
}
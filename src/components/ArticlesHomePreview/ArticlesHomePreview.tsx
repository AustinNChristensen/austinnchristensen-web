import { Card } from '@/components/Card';
import { ArticleWithSlug } from '@/lib/articles';
import { formatDate } from '@/lib/formatDate';
import { Container } from '../Container';
import { NewsletterSignup } from '../NewsletterSignup/NewsletterSignup';
import { SkillsCallout } from '../SkillsCallout/SkillsCallout';

export const ArticlesHomePreview = ({
    articles,
    skillCount,
}: {
    articles: ArticleWithSlug[];
    skillCount: number;
}) => {
    return (
        <Container className="mt-24 md:mt-28">
            <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
                <div className="flex flex-col gap-16">
                    {articles.length > 0 ? (
                        articles.map((article) => (
                            <Article key={article.href} article={article} />
                        ))
                    ) : (
                        <SkillsCallout count={skillCount} />
                    )}
                </div>
                <div className="space-y-10 lg:pl-16 xl:pl-24">
                    <NewsletterSignup />
                    {articles.length > 0 && <SkillsCallout count={skillCount} />}
                </div>
            </div>
        </Container>
    );
};

function Article({ article }: { article: ArticleWithSlug }) {
    return (
        <Card as="article">
            <Card.Title href={article.href}>
                {article.title}
            </Card.Title>
            <Card.Eyebrow as="time" dateTime={article.date} decorate>
                {formatDate(article.date)}
            </Card.Eyebrow>
            <Card.Description>{article.description}</Card.Description>
            <Card.Cta>
                {article.kind === 'note' ? 'Read note' : 'Read article'}
            </Card.Cta>
        </Card>
    );
}

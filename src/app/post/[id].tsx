import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { Comment, getComments, getPost, Post } from "../../services/api";

function CommentCard({ comment }: { comment: Comment }) {
  return (
    <View style={styles.commentCard}>
      <View style={styles.commentAvatar}>
        <Text style={styles.avatarText}>
          {comment.name.charAt(0).toUpperCase()}
        </Text>
      </View>

      <View style={styles.commentContent}>
        <Text style={styles.commentName}>{comment.name}</Text>
        <Text style={styles.commentBody}>{comment.body}</Text>
      </View>
    </View>
  );
}

export default function PostDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPostDetails = async () => {
      try {
        setError(null);

        const postId = Number(id);

        const [postData, commentsData] = await Promise.all([
          getPost(postId),
          getComments(postId),
        ]);

        setPost(postData);
        setComments(commentsData);
      } catch (err) {
        setError("Unable to load this post. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadPostDetails();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading post...</Text>
      </View>
    );
  }

  if (error || !post) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error ?? "Post not found."}</Text>

        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CommentCard comment={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <Pressable onPress={() => router.back()} style={styles.back}>
              <Text style={styles.backText}>‹ Back</Text>
            </Pressable>

            <View style={styles.postCard}>
              <View style={styles.postHeader}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {post.user_id.toString().charAt(0)}
                  </Text>
                </View>

                <View>
                  <Text style={styles.user}>User {post.user_id}</Text>

                  <Text style={styles.postLabel}>Community post</Text>
                </View>
              </View>

              <Text style={styles.title}>{post.title}</Text>

              <Text style={styles.body}>{post.body}</Text>
            </View>

            <View style={styles.commentsHeader}>
              <Text style={styles.commentsTitle}>Comments</Text>

              <Text style={styles.commentCount}>{comments.length}</Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No comments yet</Text>

            <Text style={styles.emptyText}>
              Be the first to comment on this post.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },

  list: {
    padding: 16,
    paddingBottom: 32,
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f8fafc",
  },

  loadingText: {
    marginTop: 12,
    color: "#6b7280",
  },

  error: {
    textAlign: "center",
    fontSize: 16,
    color: "#dc2626",
    marginBottom: 20,
  },

  back: {
    marginBottom: 12,
  },

  backText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#2563eb",
  },

  postCard: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },

  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  avatarText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "700",
  },

  user: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },

  postLabel: {
    fontSize: 12,
    color: "#9ca3af",
    marginTop: 2,
  },

  title: {
    fontSize: 22,
    lineHeight: 29,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 12,
  },

  body: {
    fontSize: 16,
    lineHeight: 25,
    color: "#4b5563",
  },

  commentsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 12,
  },

  commentsTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#111827",
  },

  commentCount: {
    marginLeft: 8,
    backgroundColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 3,
    fontSize: 12,
    fontWeight: "700",
    color: "#4b5563",
  },

  commentCard: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 15,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },

  commentAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#64748b",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },

  commentContent: {
    flex: 1,
  },

  commentName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 5,
  },

  commentBody: {
    fontSize: 14,
    lineHeight: 20,
    color: "#6b7280",
  },

  empty: {
    alignItems: "center",
    paddingVertical: 30,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#374151",
  },

  emptyText: {
    marginTop: 5,
    color: "#9ca3af",
  },

  backButton: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },

  backButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
